package server

import (
	"context"
	"path/filepath"
	"strconv"
	"testing"
	"time"

	"codearts2api/internal/accounts"
)

// Measure a successful local retry-driver pass without network or settlement.
// Only the selected account needs a credential snapshot.
func BenchmarkAccountRetryAdmission(b *testing.B) {
	for _, n := range []int{16, 128} {
		b.Run(strconv.Itoa(n), func(b *testing.B) {
			st, err := openTestState(b, filepath.Join(b.TempDir(), "state.json"))
			if err != nil {
				b.Fatal(err)
			}
			for i := range n {
				st.UpsertAccount(&accounts.Account{ID: strconv.Itoa(i), Provider: "workbuddy", Scope: "cn", Enabled: true, Credentials: []byte(`{"fixture":true}`)})
			}
			s := newConfiguredServer(st)
			ctx := withRoutingModel(b.Context(), "workbuddy/cn/fixture")
			success := func(context.Context, *accounts.Account) error { return nil }
			b.ReportAllocs()
			for b.Loop() {
				if a, err := s.withAccountRetry(ctx, time.Minute, success); err != nil || a == nil {
					b.Fatal("admission failed", err)
				}
			}
		})
	}
}

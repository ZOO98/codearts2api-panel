package server

import (
	"codearts2api/internal/accounts"
	"codearts2api/internal/provider"
)

// interactiveRewardsSupported reports whether the account's upstream adapter
// can complete a daily reward only with a human-provided proof. The console
// uses it to decide whether to offer the verification entry.
func (s *Server) interactiveRewardsSupported(a *accounts.Account) bool {
	if a == nil || s.Providers == nil {
		return false
	}
	adapter, ok := s.Providers.Get(a.ProviderID())
	if !ok {
		return false
	}
	_, ok = adapter.(provider.InteractiveDaily)
	return ok
}

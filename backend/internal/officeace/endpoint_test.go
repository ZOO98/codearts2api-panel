package officeace

import "testing"

func TestCredentialEndpointPinned(t *testing.T) {
	c := New()
	for _, bad := range []string{
		"http://api.modelarts-maas.com/v2",
		"https://other.invalid/v2",
		DefaultMaaSBase + "/other",
		DefaultMaaSBase + ":8443/v2",
		"http://modelgw-0006.officeace.cn-southwest-2.huaweicloud-agentarts.com",
		"https://modelgw-0006.officeace.cn-southwest-2.huaweicloud-agentarts.com:443",
		"https://modelgw-0006.officeace.cn-southwest-2.huaweicloud-agentarts.com/other",
	} {
		if _, err := c.maasBase(Credentials{MaaSBaseURL: bad}); err == nil {
			t.Errorf("accepted %q", bad)
		}
	}
	for _, good := range []string{"", DefaultMaaSBase, "api.modelarts-maas.com/v2", DefaultMaaSBase + "/v2/"} {
		if target, err := c.maasBase(Credentials{MaaSBaseURL: good}); err != nil || target != DefaultMaaSBase+"/v2" {
			t.Fatalf("unexpected target for %q", good)
		}
	}
	const shardHost = "modelgw-0006.officeace.cn-southwest-2.huaweicloud-agentarts.com"
	const shardWant = "https://" + shardHost + "/v2"
	for _, good := range []string{shardHost, shardHost + "/", shardHost + "/v2", "https://" + shardHost, "https://" + shardHost + "/v2/"} {
		if target, err := c.maasBase(Credentials{MaaSBaseURL: good}); err != nil || target != shardWant {
			t.Fatalf("unexpected target for %q: got %q err %v", good, target, err)
		}
	}
}

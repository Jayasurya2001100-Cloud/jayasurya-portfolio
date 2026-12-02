export type Status = 'Earned' | 'In Progress' | 'Planned' | 'Pending Verification'
export const certifications: { id: string; name: string; issuer: string; img: string; status: Status; credentialId: string; issued: string; verifyUrl: string }[] = [
  { id: 'ai-900', name: 'AI-900 Azure AI Fundamentals', issuer: 'Microsoft', img: '/certs/ai-900.jpeg', status: 'Earned', credentialId: '', issued: '', verifyUrl: '' },
  { id: 'ai-102', name: 'AI-102 Azure AI Engineer Associate', issuer: 'Microsoft', img: '/certs/ai-102.jpeg', status: 'Earned', credentialId: '', issued: '', verifyUrl: '' },
  { id: 'dp-600', name: 'DP-600 Fabric Analytics Engineer Associate', issuer: 'Microsoft', img: '/certs/dp-600.jpeg', status: 'Pending Verification', credentialId: '', issued: '', verifyUrl: '' },
  { id: 'dp-700', name: 'DP-700 Fabric Data Engineer Associate', issuer: 'Microsoft', img: '/certs/dp-700.jpeg', status: 'Earned', credentialId: '', issued: '', verifyUrl: '' },
  { id: 'ga', name: 'Google Analytics Certification', issuer: 'Google', img: '/certs/google-analytics.jpeg', status: 'Pending Verification', credentialId: '', issued: '', verifyUrl: '' },
  { id: 'cca', name: 'Claude Certified Architect', issuer: 'Anthropic', img: '/certs/claude-architect.jpeg', status: 'Pending Verification', credentialId: '', issued: '', verifyUrl: '' },
  { id: 'ccd', name: 'Claude Certified Developer', issuer: 'Anthropic', img: '/certs/claude-developer.jpeg', status: 'Earned', credentialId: '', issued: '', verifyUrl: '' },
  { id: 'ccas', name: 'Claude Certified Associate', issuer: 'Anthropic', img: '/certs/claude-associate.jpeg', status: 'Pending Verification', credentialId: '', issued: '', verifyUrl: '' },
]

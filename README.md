# Lienka VAPT Tools

Standalone Vulnerability Assessment and Penetration Testing (VAPT) Tools platform yang diekstrak dari Lienka Security Platform.

## Features

### Core VAPT Tools
- **Web Vulnerability Scanner** - Comprehensive web application security scanner
- **Network Scanner** - Port scanning, service detection, and OS fingerprinting
- **API Security Tester** - REST/GraphQL API security testing
- **SSL/TLS Analyzer** - Certificate validation and protocol analysis
- **DNS Enumeration** - Subdomain discovery and DNS analysis
- **WHOIS Lookup** - Domain intelligence gathering

### Advanced Features
- **Real-time Scanning** - Live scan status and progress monitoring
- **Comprehensive Reporting** - Detailed vulnerability reports with remediation
- **Dashboard Analytics** - Security metrics and trend analysis
- **Multi-tier Access** - Free, Basic, Premium, Enterprise tiers
- **Role-based Permissions** - Admin, Expert, Auditor, User roles

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **API**: Next.js API Routes
- **Authentication**: JWT-based auth system
- **Validation**: Zod schemas
- **Icons**: Lucide React
- **Animations**: Framer Motion

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd lienka-vapttools
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:4000](http://localhost:4000) in your browser.

## 🔧 Configuration

### Environment Variables

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:4000
```

### API Endpoints

All VAPT tools are accessible through REST API endpoints:

- `/api/vapt/scan/web` - Web vulnerability scanning
- `/api/vapt/scan/network` - Network scanning
- `/api/vapt/scan/api` - API security testing
- `/api/vapt/scan/ssl` - SSL/TLS analysis
- `/api/vapt/scan/dns` - DNS enumeration
- `/api/vapt/scan/whois` - WHOIS lookup

## 🎯 Usage

### Web Vulnerability Scanner
```typescript
import { webVulnerabilityScannerService } from '@/services/vaptToolsService';

const config = {
  target_url: 'https://example.com',
  scan_type: 'full',
  include_ajax_spider: true,
  auth_required: false
};

const result = await webVulnerabilityScannerService.startScan(config);
```

### Network Scanner
```typescript
import { networkScannerService } from '@/services/vaptToolsService';

const config = {
  target_hosts: '192.168.1.0/24',
  scan_type: 'discovery',
  timing_template: 'normal'
};

const result = await networkScannerService.startScan(config);
```

## Project Structure

```
lienka-vapttools/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── api/            # API endpoints
│   │   │   ├── vapt/       # VAPT API routes
│   │   │   └── vapt-tools/ # Tool-specific APIs
│   │   ├── tools/          # Tool pages
│   │   └── page.tsx        # Homepage
│   ├── components/         # React components
│   ├── config/            # Configuration files
│   ├── lib/               # Utility libraries
│   ├── services/          # API services
│   ├── styles/            # CSS styles
│   └── types/             # TypeScript types
├── public/                # Static assets
└── package.json
```

## Security Features

- **Input Validation** - Comprehensive input sanitization
- **Rate Limiting** - API rate limiting and abuse prevention
- **Authentication** - JWT-based secure authentication
- **Authorization** - Role-based access control
- **Audit Logging** - Complete audit trail
- **Data Encryption** - Sensitive data encryption

## Supported Scan Types

### Web Application Security
- SQL Injection detection
- Cross-Site Scripting (XSS)
- Cross-Site Request Forgery (CSRF)
- Directory traversal
- Authentication bypass
- Session management flaws

### Network Security
- Port scanning (TCP/UDP)
- Service version detection
- OS fingerprinting
- Vulnerability mapping
- Network topology discovery

### API Security
- Authentication testing
- Authorization bypass
- Input validation
- Rate limiting analysis
- GraphQL security testing

## User Interface

- **Modern Design** - Clean and intuitive interface
- **Responsive Layout** - Mobile-friendly design
- **Real-time Updates** - Live scan progress
- **Interactive Charts** - Security metrics visualization
- **Dark/Light Mode** - Theme customization

## Reporting

- **Executive Summary** - High-level security overview
- **Technical Details** - Detailed vulnerability information
- **Remediation Guide** - Step-by-step fix instructions
- **Compliance Mapping** - OWASP, NIST, ISO standards
- **Export Options** - PDF, CSV, JSON formats

## Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Docker Deployment
```bash
docker build -t lienka-vapttools .
docker run -p 4000:4000 lienka-vapttools
```

##  Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Documentation: [docs.lienka.my.id](https://docs.lienka.my.id)
- Email: support@lienka.my.id
- Issues: GitHub Issues

## Version History

- **v1.0.0** - Initial standalone release
- Extracted from Lienka Security Platform
- Complete VAPT tools suite
- Modern Next.js 14 architecture

---

**Lienka VAPT Tools** - Professional Vulnerability Assessment & Penetration Testing Platform

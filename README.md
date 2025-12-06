# AI-Powered RFP Management System

A comprehensive full-stack web application that revolutionizes the Request for Proposal (RFP) procurement process through artificial intelligence. This system enables organizations to transform natural language requirements into structured RFPs, efficiently manage vendor relationships, automate proposal distribution, intelligently parse vendor responses, and receive AI-powered recommendations for optimal vendor selection.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=flat-square&logo=tailwind-css)
![AI SDK](https://img.shields.io/badge/AI%20SDK-Vercel-black?style=flat-square)

**Developed by:** Yash Mule  
**Contact:** [yash.mule.engineer@gmail.com](mailto:yash.mule.engineer@gmail.com)

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Usage Guide](#usage-guide)
- [AI Integration](#ai-integration)
- [Screenshots](#screenshots)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)
- [License](#license)

---

## Features

### 1. AI-Powered RFP Creation
- **Natural Language Processing**: Simply describe your procurement needs in plain English
- **Automatic Structuring**: AI extracts and organizes title, category, budget, deadline, and requirements
- **Instant Generation**: Transform unstructured text into formal RFP documents in seconds

### 2. Vendor Management
- **Full CRUD Operations**: Create, read, update, and delete vendor records
- **Categorization**: Organize vendors by service category (IT, Cloud, Marketing, etc.)
- **Contact Management**: Store contact person, email, phone, and notes for each vendor

### 3. Email Distribution
- **Bulk Sending**: Send RFPs to multiple selected vendors simultaneously
- **Professional Templates**: Auto-generated email content with all RFP details
- **Tracking**: Monitor which vendors received which RFPs

### 4. AI Email Parsing
- **Automatic Extraction**: Parse unstructured vendor response emails into structured data
- **Smart Recognition**: AI identifies pricing, timeline, terms, and key differentiators
- **Flexible Input**: Handles various email formats and writing styles

### 5. Proposal Comparison & Recommendation
- **Side-by-Side Comparison**: Visual table comparing all vendor proposals
- **AI Scoring**: Automatic scoring based on requirement matching
- **Recommendations**: AI-generated vendor recommendations with reasoning
- **Risk Analysis**: Identification of potential risks and considerations

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript 5.0 |
| **Styling** | Tailwind CSS 4.0 |
| **UI Components** | shadcn/ui |
| **AI Integration** | Vercel AI SDK |
| **AI Model** | OpenAI GPT-4o-mini |
| **State Management** | React Hooks + SWR |
| **Database** | In-memory (upgradeable to PostgreSQL/MongoDB) |
| **Email** | Simulated (upgradeable to SendGrid/AWS SES) |

---

## Project Structure

```
ai-rfp-management-system/
├── app/                              # Next.js App Router
│   ├── api/                          # API Routes
│   │   ├── ai/
│   │   │   └── compare/route.ts      # POST AI comparison analysis
│   │   ├── email/
│   │   │   ├── list/route.ts         # GET sent emails
│   │   │   ├── receive/route.ts      # POST parse vendor response
│   │   │   └── send/route.ts         # POST send RFP emails
│   │   ├── proposals/
│   │   │   ├── all/route.ts          # GET all proposals
│   │   │   └── by-rfp/[rfpId]/route.ts # GET proposals for RFP
│   │   ├── rfps/
│   │   │   ├── [id]/route.ts         # GET, PUT, DELETE single RFP
│   │   │   ├── from-text/route.ts    # POST AI-powered RFP generation
│   │   │   └── route.ts              # GET all, POST create RFP
│   │   └── vendors/
│   │       ├── [id]/route.ts         # GET, PUT, DELETE single vendor
│   │       └── route.ts              # GET all, POST create vendor
│   ├── compare/page.tsx              # Proposal comparison page
│   ├── inbox/page.tsx                # Email inbox page
│   ├── rfps/
│   │   ├── create/page.tsx           # Create RFP page
│   │   └── send/page.tsx             # Send RFP page
│   ├── vendors/page.tsx              # Vendor management page
│   ├── globals.css                   # Global styles
│   ├── layout.tsx                    # Root layout with sidebar
│   └── page.tsx                      # Dashboard
├── components/                       # React Components
│   ├── layout/
│   │   ├── header.tsx                # Page header component
│   │   └── sidebar.tsx               # Navigation sidebar
│   ├── theme-provider.tsx            # Theme provider component
│   └── ui/                           # shadcn/ui components (40+ components)
├── hooks/                            # Custom React Hooks
│   ├── use-mobile.ts                 # Mobile detection hook
│   └── use-toast.ts                  # Toast notification hook
├── lib/                              # Utility Libraries
│   ├── ai-prompts.ts                 # AI prompt templates
│   ├── db.ts                         # In-memory database
│   ├── types.ts                      # TypeScript interfaces
│   └── utils.ts                      # Utility functions
├── public/                           # Static Assets
│   ├── icon.svg                      # App icon
│   └── placeholder images...         # Placeholder images
├── styles/
│   └── globals.css                   # Additional global styles
├── .env.example                      # Environment variables template
├── .env.local                        # Environment variables (local)
├── .gitignore                        # Git ignore rules
├── components.json                   # shadcn/ui configuration
├── next.config.mjs                   # Next.js configuration
├── package.json                      # Dependencies and scripts
├── postcss.config.mjs                # PostCSS configuration
├── tailwind.config.ts                # Tailwind CSS configuration
├── tsconfig.json                     # TypeScript configuration
└── README.md                         # Project documentation
```

---

## Getting Started

### Prerequisites

- Node.js 18.0 or higher
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/YashMuleDev/ai-rfp-management-system.git
   cd rfp-management-system
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   \`\`\`

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   \`\`\`env
   # OpenAI API Key (required for AI features)
   OPENAI_API_KEY=sk-your-openai-api-key-here
   
   # Optional: Email service configuration
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password
   \`\`\`

4. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   \`\`\`

5. **Open the application**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## API Documentation

### RFPs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/rfps` | Get all RFPs |
| POST | `/api/rfps` | Create new RFP |
| GET | `/api/rfps/[id]` | Get single RFP |
| PUT | `/api/rfps/[id]` | Update RFP |
| DELETE | `/api/rfps/[id]` | Delete RFP |
| POST | `/api/rfps/from-text` | Generate RFP from natural language |

### Vendors

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/vendors` | Get all vendors |
| POST | `/api/vendors` | Create new vendor |
| GET | `/api/vendors/[id]` | Get single vendor |
| PUT | `/api/vendors/[id]` | Update vendor |
| DELETE | `/api/vendors/[id]` | Delete vendor |

### Email

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/email/send` | Send RFP to vendors |
| POST | `/api/email/receive` | Parse vendor response email |
| GET | `/api/email/list` | Get sent email history |

### Proposals

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/proposals/by-rfp/[rfpId]` | Get proposals for specific RFP |
| POST | `/api/ai/compare` | Generate AI comparison analysis |

---

## Usage Guide

### Step 1: Create an RFP

1. Navigate to **Create RFP** from the sidebar
2. Enter your procurement needs in plain English, for example:
   \`\`\`
   We need cloud hosting services for our e-commerce platform. 
   Budget is $30,000-$50,000 annually. Requirements include 99.9% 
   uptime, 24/7 support, auto-scaling, and SOC 2 compliance. 
   Proposals due in 2 weeks.
   \`\`\`
3. Click **Generate with AI** to create structured RFP
4. Review and edit the generated fields if needed
5. Click **Create RFP** to save

### Step 2: Add Vendors

1. Navigate to **Vendors** from the sidebar
2. Click **Add Vendor**
3. Enter vendor details (name, email, category, contact person)
4. Repeat for all potential vendors

### Step 3: Send RFP to Vendors

1. Navigate to **Send RFP** from the sidebar
2. Select the RFP from the dropdown
3. Check the vendors you want to receive this RFP
4. Click **Preview Email** to review the message
5. Click **Send to Selected Vendors**

### Step 4: Receive Vendor Responses

1. Navigate to **Inbox** from the sidebar
2. Select the relevant RFP
3. Paste the vendor's response email into the text area
4. Click **Parse with AI** to extract structured data
5. Review the parsed proposal and click **Save Response**

### Step 5: Compare Proposals

1. Navigate to **Compare** from the sidebar
2. Select the RFP with received proposals
3. View the side-by-side comparison table
4. Click **Generate AI Analysis** for scoring and recommendations
5. Review AI insights to make informed decision

---

## AI Integration

### Vercel AI SDK

This project uses the Vercel AI SDK for seamless AI integration:

```typescript
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

const { text } = await generateText({
  model: openai("gpt-4o-mini"),
  prompt: "Your prompt here"
})
```

### AI Prompts

Three main AI operations are performed:

1. **RFP Generation** (`lib/ai-prompts.ts`)
   - Converts natural language to structured RFP JSON
   - Extracts: title, category, description, budget range, deadline, requirements

2. **Email Parsing** (`lib/ai-prompts.ts`)
   - Parses unstructured vendor emails
   - Extracts: vendor name, proposed price, timeline, key points

3. **Proposal Comparison** (`lib/ai-prompts.ts`)
   - Analyzes multiple proposals against RFP requirements
   - Generates: scores, strengths/weaknesses, recommendation, risks

---

## Screenshots

### Dashboard
The main dashboard showing RFP statistics, recent RFPs, vendors, and quick actions.

### Create RFP
AI-powered RFP creation from natural language input.

### Vendor Management
Full CRUD interface for managing vendor database.

### Send RFP
Select and send RFPs to multiple vendors simultaneously.

### Inbox
Receive and parse vendor response emails with AI.

### Compare Proposals
Side-by-side comparison with AI-generated analysis and recommendations.

---

## Development Notes

This project was developed as a comprehensive solution for AI-powered RFP management, demonstrating:

- **Full-stack development** with modern React and Next.js patterns
- **AI integration** using OpenAI's GPT models for natural language processing
- **Clean architecture** with proper separation of concerns
- **Type-safe development** with comprehensive TypeScript usage
- **User-centered design** with intuitive workflow and error handling

## Future Enhancements

- [ ] **Persistent Database**: Migrate to PostgreSQL or MongoDB
- [ ] **Real Email Integration**: SendGrid, AWS SES, or Resend
- [ ] **User Authentication**: Multi-user support with role-based access
- [ ] **Document Upload**: Support for PDF/Word RFP documents
- [ ] **Email Webhooks**: Automatic email ingestion via webhooks
- [ ] **Export Functionality**: Export RFPs and comparisons to PDF
- [ ] **Notification System**: Email notifications for new responses
- [ ] **Analytics Dashboard**: Track RFP success rates and vendor performance
- [ ] **Template Library**: Pre-built RFP templates by category
- [ ] **Audit Trail**: Complete history of all actions and changes

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License. Feel free to use, modify, and distribute as needed.

---

## Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Vercel AI SDK](https://sdk.vercel.ai/) - AI integration
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [OpenAI](https://openai.com/) - GPT-4o-mini model

---

## Contact

Yash Mule - [yash.mule.engineer@gmail.com](mailto:yash.mule.engineer@gmail.com)

Project Link: [https://github.com/YashMuleDev/ai-rfp-management-system](https://github.com/YashMuleDev/ai-rfp-management-system)

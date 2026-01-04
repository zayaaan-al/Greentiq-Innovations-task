# Sales Dashboard - Complete Setup Guide

## Overview
This is a full-stack Sales Dashboard application built with Next.js, React, TypeScript, Tailwind CSS, and MongoDB.

## ✅ Implemented Features

### Frontend
- ✅ **Dashboard Layout** - Responsive design with sidebar, header, and main content area
- ✅ **Company Details Section** - Displays company information with tabs (Company, Activities, Contacts, Sales, Requests)
- ✅ **Sales/Leads Table** - Interactive table with columns: Status, Sale Date, Amount, Stage, Next Activity, Sale Name
- ✅ **Status Badges** - Color-coded status indicators (Open: Teal, Lost: Red, Sold: Green, Stalled: Orange)
- ✅ **Add New Lead/Sale Modal** - Form with validation for adding new sales
- ✅ **Pagination** - Implemented with page navigation controls
- ✅ **Responsive Design** - Mobile-first responsive UI using Tailwind CSS

### Backend
- ✅ **API Layer** - Next.js API routes at `/api/sales`
- ✅ **GET /api/sales** - Fetch sales with pagination (query params: page, limit)
- ✅ **POST /api/sales** - Create new sale record with validation
- ✅ **Mock Data Layer** - In-memory data storage for quick testing
- ✅ **Form Validation** - Client-side and server-side validation

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Install mongoose (for future MongoDB integration)
npm install mongoose
```

### Environment Variables

Create `.env.local` in the root directory:

```env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/sales-dashboard?retryWrites=true&w=majority
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Currently using mock data - no MongoDB connection required for testing.

### Running the Application

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── sales/
│   │       └── route.ts          # Sales API endpoints (GET, POST)
│   ├── globals.css               # Global styles and custom Tailwind classes
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main dashboard page (with state management)
│
├── components/
│   ├── NewSaleModal.tsx          # Modal for adding new sales
│   ├── Modal.tsx                 # Generic modal component
│   └── ... (other components)
│
├── lib/
│   └── mongodb.ts                # MongoDB connection utility
│
└── models/
    └── Sales.ts                  # MongoDB schema for Sales
```

## 🎯 API Endpoints

### GET /api/sales
Fetch sales with pagination

**Query Parameters:**
- `page` (default: 1) - Page number
- `limit` (default: 10) - Records per page

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "1",
      "saleName": "45 Components - RTS",
      "status": "Open",
      "amount": "17344.00",
      "stage": "Proposal (60%)",
      "nextActivityDate": "06/11/2024",
      "saleDate": "01/02/2025"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 4,
    "totalPages": 1
  }
}
```

### POST /api/sales
Create a new sale

**Request Body:**
```json
{
  "saleName": "New Sale",
  "status": "Open",
  "amount": "5000.00",
  "stage": "Discovery (20%)",
  "nextActivityDate": "2025-01-15"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "1234567890",
    "saleName": "New Sale",
    "status": "Open",
    "amount": "5000.00",
    "stage": "Discovery (20%)",
    "nextActivityDate": "2025-01-15",
    "saleDate": "03/01/2026"
  },
  "message": "Sale created successfully"
}
```

## 🔄 Data Flow

1. **Page Load** → Fetches sales from `/api/sales` with pagination
2. **Add Sale** → User clicks "New" button → Modal opens → Form submission → POST to `/api/sales` → Refreshes table
3. **Pagination** → User clicks next/previous → Fetches new page from API → Updates table

## 📝 Form Validation

### Client-Side
- Sale Name: Required, max 100 characters
- Amount: Required, valid number format (0.00)
- Stage: Required, custom text
- Next Activity Date: Required, valid date format
- Status: Required dropdown (Open, Lost, Sold, Stalled)

### Server-Side
- All fields required
- Amount format validation using regex
- Returns 400 for validation errors

## 🔗 MongoDB Integration (Ready to Deploy)

The application is set up for MongoDB integration:

1. **MongoDB Connection** (`src/lib/mongodb.ts`)
   - Handles connection pooling
   - Global caching to prevent multiple connections

2. **Sales Schema** (`src/models/Sales.ts`)
   - Defined with validation
   - Timestamps included

To enable MongoDB:
1. Set valid `MONGODB_URI` in `.env.local`
2. Uncomment MongoDB calls in `/api/sales/route.ts`
3. API will use real database instead of mock data

## 🎨 Styling

- **Tailwind CSS** - Utility-first CSS framework
- **Custom Classes** - Defined in `globals.css`:
  - `.sidebar-icon` - Navigation icon styles
  - `.nav-tab` - Company tab styles
  - `.sub-tab` - Activities/Contacts/Sales tab styles
  - `.table-th`, `.table-td` - Table styling

## 🚨 Error Handling

- **Network Errors** - Falls back to mock data
- **Validation Errors** - Displays user-friendly error messages in modal
- **API Errors** - Shows error toast in main content area

## 🔐 Security Considerations

- Input validation on both client and server
- CORS headers ready for deployment
- Environment variables for sensitive data
- Request validation before processing

## 📱 Responsive Breakpoints

- Mobile-first design
- Right sidebar hidden on screens < `xl` (1280px)
- Table scrollable on mobile
- Flexible grid layout for company details

## 🧪 Testing the Application

1. **View Sales Table** - Page loads with mock data
2. **Pagination** - Click next/previous buttons to navigate pages
3. **Add New Sale** - Click "New" button → Fill form → Submit
4. **Form Validation** - Leave fields empty or enter invalid data to test validation
5. **Status Badges** - Different colors for different statuses

## 📚 Technologies Used

- **Next.js 16.1.1** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **Mongoose** - MongoDB ODM (configured, not required for mock data)
- **Material Icons** - Icon library

## 🔄 Future Enhancements

1. **Real MongoDB Integration** - Replace mock data with database
2. **Authentication** - User login and permissions
3. **Advanced Search** - Filter and search sales
4. **Bulk Operations** - Delete, export multiple records
5. **Activity Timeline** - Track all changes
6. **Analytics Dashboard** - Sales metrics and charts
7. **Export Features** - CSV/PDF export
8. **Real-time Updates** - WebSocket for live data

## 🛠️ Development Commands

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 📞 Support

For issues or questions, check the browser console for detailed error messages and the terminal for server logs.

---

**Last Updated:** January 3, 2026
**Status:** ✅ Ready for Development & Testing

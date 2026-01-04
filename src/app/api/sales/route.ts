import { NextRequest, NextResponse } from 'next/server';

// Mock data storage (in-memory)
let mockSales = [
  {
    _id: '1',
    saleName: '45 Components - RTS',
    status: 'Open',
    amount: '17344.00',
    stage: 'Proposal (60%)',
    nextActivityDate: '06/11/2024',
    saleDate: '01/02/2025',
  },
  {
    _id: '2',
    saleName: 'Premium Support',
    status: 'Lost',
    amount: '3200.00',
    stage: 'Lost',
    nextActivityDate: '07/07/2024',
    saleDate: '07/07/2024',
  },
  {
    _id: '3',
    saleName: 'Introduction package - 48 months',
    status: 'Sold',
    amount: '47230.00',
    stage: 'Sold',
    nextActivityDate: '27/04/2024',
    saleDate: '27/04/2024',
  },
  {
    _id: '4',
    saleName: 'Introduction package for Arkitekter',
    status: 'Stalled',
    amount: '23550.00',
    stage: 'Stalled',
    nextActivityDate: '02/03/2024',
    saleDate: '02/03/2021',
  },
];

export async function GET(request: NextRequest) {
  try {
    // Get pagination parameters
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    // Fetch paginated sales
    const total = mockSales.length;
    const sales = mockSales.slice(skip, skip + limit);

    const totalPages = Math.ceil(total / limit);

    return NextResponse.json(
      {
        success: true,
        data: sales,
        pagination: {
          page,
          limit,
          total,
          totalPages,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching sales:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch sales',
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { saleName, status, amount, stage, nextActivityDate } = body;

    // Validation
    if (!saleName || !status || !amount || !stage || !nextActivityDate) {
      return NextResponse.json(
        {
          success: false,
          error: 'All fields are required',
        },
        { status: 400 }
      );
    }

    // Validate amount format
    if (!/^\d+(\.\d{1,2})?$/.test(amount)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid amount format',
        },
        { status: 400 }
      );
    }

    // Create new sale record
    const newSale = {
      _id: Date.now().toString(),
      saleName,
      status,
      amount,
      stage,
      nextActivityDate,
      saleDate: new Date().toLocaleDateString('en-GB'),
    };

    // Add to mock data (prepend to show latest first)
    mockSales.unshift(newSale);

    return NextResponse.json(
      {
        success: true,
        data: newSale,
        message: 'Sale created successfully',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating sale:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create sale',
      },
      { status: 500 }
    );
  }
}

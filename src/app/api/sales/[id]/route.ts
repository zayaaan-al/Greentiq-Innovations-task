import { NextRequest, NextResponse } from 'next/server';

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

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // ✅ FIX
) {
  try {
    const { id } = await params; // ✅ FIX

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Sale ID is required' },
        { status: 400 }
      );
    }

    const saleIndex = mockSales.findIndex((sale) => sale._id === id);

    if (saleIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Sale not found' },
        { status: 404 }
      );
    }

    const deletedSale = mockSales.splice(saleIndex, 1)[0];

    return NextResponse.json(
      {
        success: true,
        data: deletedSale,
        message: 'Sale deleted successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting sale:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete sale' },
      { status: 500 }
    );
  }
}

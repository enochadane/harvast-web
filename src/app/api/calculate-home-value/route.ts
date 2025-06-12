import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { homeDetails } = await request.json();
    console.log(homeDetails);

    // Call the Lambda function to calculate the estimate

    const data = { estimatedHomeValue: 800000 };

    return NextResponse.json(data, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: 'Error calculating home estimate.' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, service, message } = await request.json();

    // Here you would typically integrate with Nodemailer or another email service
    // For now, we'll just return a success response
    
    console.log('Contact form submission:', {
      name,
      email,
      subject,
      service,
      message,
      timestamp: new Date().toISOString()
    });

    // In a real implementation, you would:
    // 1. Send email to josephabhishek082@gmail.com using Nodemailer
    // 2. Send confirmation email to the user
    // 3. Store the submission in a database if needed

    return NextResponse.json(
      { message: 'Message sent successfully!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}
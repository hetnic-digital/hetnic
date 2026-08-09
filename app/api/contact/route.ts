import { NextRequest, NextResponse } from 'next/server'
import { ZodError } from 'zod'
import { contactFormSchema } from '@/lib/validations'
import { sendContactEmail, sendConfirmationEmail } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate request body
    const validatedData = contactFormSchema.parse(body)

    // Send email to company inbox
    await sendContactEmail(
      validatedData.name,
      validatedData.email,
      validatedData.message,
      validatedData.phone,
      validatedData.company,
      validatedData.projectType,
      validatedData.budget
    )

    // Send confirmation email to user
    await sendConfirmationEmail(validatedData.name, validatedData.email)

    return NextResponse.json(
      { message: 'Message sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)

    if (error instanceof ZodError) {
      return NextResponse.json(
        { message: error.issues[0]?.message || 'Validation failed' },
        { status: 400 }
      )
    }

    if (error instanceof Error) {
      return NextResponse.json(
        { message: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

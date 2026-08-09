import { NextRequest, NextResponse } from 'next/server'
import { ZodError } from 'zod'
import { newsletterSchema } from '@/lib/validations'

// Simple in-memory storage (replace with database in production)
const subscribers = new Set<string>()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const validatedData = newsletterSchema.parse(body)
    const email = validatedData.email.toLowerCase().trim()

    if (subscribers.has(email)) {
      return NextResponse.json(
        { message: 'Already subscribed with this email' },
        { status: 400 }
      )
    }

    subscribers.add(email)

    return NextResponse.json(
      { message: 'Successfully subscribed to newsletter' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Newsletter subscription error:', error)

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

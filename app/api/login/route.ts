import { NextResponse } from 'next/server'

export async function POST(req: Request) {

  const body = await req.json()

  const { email, password, twoFactor } = body

  console.log("Login attempt:", email, password, twoFactor)

  return NextResponse.json({
    success: true
  })

}
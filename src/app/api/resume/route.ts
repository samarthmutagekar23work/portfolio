import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'public', 'resume.pdf')
    
    if (!fs.existsSync(filePath)) {
      console.error('❌ resume.pdf not found at:', filePath)
      return new NextResponse(
        JSON.stringify({ error: 'Resume not found. Place resume.pdf in /public folder.' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const fileBuffer = fs.readFileSync(filePath)
    const fileSize = fs.statSync(filePath).size

    console.log('✅ Serving resume, size:', fileSize, 'bytes')

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="Samarth_Mutagekar_Resume.pdf"',
        'Content-Length': fileSize.toString(),
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      },
    })
  } catch (error) {
    console.error('❌ Resume API error:', error)
    return new NextResponse('Server error', { status: 500 })
  }
}

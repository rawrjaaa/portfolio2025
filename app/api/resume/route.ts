import { NextRequest, NextResponse } from 'next/server';
import { readFile, access } from 'fs/promises';
import { join } from 'path';
import { constants } from 'fs';

export async function GET() {
  try {
    // Path ke file resume Anda
    const resumePath = join(process.cwd(), 'private', 'documents', 'Resume_Aditya.pdf');
    
    // Cek apakah file ada
    await access(resumePath, constants.F_OK);
    
    // Baca file
    const fileBuffer = await readFile(resumePath);
    
    // Return file sebagai response
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'inline; filename="Resume_Aditya.pdf"',
        'Cache-Control': 'public, max-age=31536000',
        'Content-Length': fileBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error('Error reading resume file:', error);
    console.error('Attempted path:', join(process.cwd(), 'private', 'documents', 'Resume_Aditya.pdf'));
    
    // Cek berbagai kemungkinan nama file
    const alternativePaths = [
      join(process.cwd(), 'private', 'documents', 'Resume Aditya.pdf'),
      join(process.cwd(), 'private', 'documents', 'resume_aditya.pdf'),
      join(process.cwd(), 'private', 'documents', 'resume_en.pdf'),
    ];
    
    for (const altPath of alternativePaths) {
      try {
        await access(altPath, constants.F_OK);
        console.log('Found alternative file at:', altPath);
        break;
      } catch {
        // File tidak ada
      }
    }
    
    return new NextResponse(
      JSON.stringify({ 
        error: 'Resume not found',
        message: 'The resume file could not be found on the server.',
        attempted_path: resumePath 
      }), 
      { 
        status: 404,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
}
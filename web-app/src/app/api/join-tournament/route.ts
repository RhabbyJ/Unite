import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { teamName, teammates } = body;

        // Simulate processing delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // Mock Riot API response
        const mockTournamentCode = "NA1-TOURNAMENT-CODE-" + Math.floor(Math.random() * 10000);

        return NextResponse.json({
            success: true,
            tournamentCode: mockTournamentCode,
            message: `Team ${teamName} registered successfully!`
        });

    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Failed to join tournament' },
            { status: 500 }
        );
    }
}

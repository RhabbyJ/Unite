'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"

export default function Dashboard() {
    const [teamName, setTeamName] = useState("")
    const [isLocked, setIsLocked] = useState(false)
    // Initialize with 4 empty slots (null)
    const [teammates, setTeammates] = useState<(string | null)>([null, null, null, null])
    const [isLoading, setIsLoading] = useState(false)
    const [tournamentCode, setTournamentCode] = useState<string | null>(null)

    const inviteTeammate = (index: number) => {
        const newTeammates = [...teammates]
        newTeammates[index] = "Player " + (Math.floor(Math.random() * 1000)) // Simulating an invite acceptance
        setTeammates(newTeammates)
    }

    const kickTeammate = (index: number) => {
        const newTeammates = [...teammates]
        newTeammates[index] = null
        setTeammates(newTeammates)
    }

    // Count actual players (Captain + non-null teammates)
    const playerCount = 1 + teammates.filter(t => t !== null).length

    return (
        <div className="container mx-auto p-8">
            <h1 className="text-3xl font-bold mb-8">Team Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Team Management */}
                <Card>
                    <CardHeader>
                        <CardTitle>Your Team</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div>
                                <Label>Team Name</Label>
                                <Input
                                    value={teamName}
                                    onChange={(e) => setTeamName(e.target.value)}
                                    disabled={isLocked}
                                    placeholder="Enter team name"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Roster ({playerCount}/5)</Label>

                                {/* Slot 1: Captain (Always filled) */}
                                <div className="p-3 bg-secondary rounded-md flex justify-between items-center border border-primary/20">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold">You (Captain)</span>
                                        <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">Ready</span>
                                    </div>
                                </div>

                                {/* Slots 2-5: Teammates */}
                                {teammates.map((member, i) => (
                                    <div key={i} className="p-3 bg-secondary/50 rounded-md flex justify-between items-center h-14">
                                        {member ? (
                                            <>
                                                <span>{member}</span>
                                                <Button
                                                    variant="destructive"
                                                    size="sm"
                                                    disabled={isLocked}
                                                    onClick={() => kickTeammate(i)}
                                                >
                                                    Kick
                                                </Button>
                                            </>
                                        ) : (
                                            <>
                                                <span className="text-muted-foreground italic">Empty Slot</span>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="border-dashed"
                                                    disabled={isLocked}
                                                    onClick={() => inviteTeammate(i)}
                                                >
                                                    + Invite
                                                </Button>
                                            </>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div className="pt-4 border-t">
                                {!isLocked ? (
                                    <Button
                                        className="w-full"
                                        onClick={() => setIsLocked(true)}
                                        disabled={playerCount < 5 || !teamName} // Require full team
                                    >
                                        {playerCount < 5 ? "Fill Roster to Lock" : "Lock Team & Pay Entry"}
                                    </Button>
                                ) : (
                                    <Button className="w-full" variant="secondary" disabled>
                                        Team Locked - Ready for Tournament
                                    </Button>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Active Tournaments */}
                <Card>
                    <CardHeader>
                        <CardTitle>Available Tournaments</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="border rounded-lg p-4">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold">Iron/Bronze Clash</h3>
                                    <span className="text-green-500 font-bold">Open</span>
                                </div>
                                <p className="text-sm text-muted-foreground mb-4">Entry: 5 USDC / Team</p>

                                {!tournamentCode ? (
                                    <Button
                                        className="w-full"
                                        disabled={!isLocked || isLoading}
                                        onClick={async () => {
                                            setIsLoading(true);
                                            try {
                                                const res = await fetch('/api/join-tournament', {
                                                    method: 'POST',
                                                    headers: { 'Content-Type': 'application/json' },
                                                    body: JSON.stringify({ teamName, teammates })
                                                });
                                                const data = await res.json();
                                                if (data.success) {
                                                    setTournamentCode(data.tournamentCode);
                                                }
                                            } catch (e) {
                                                console.error(e);
                                            } finally {
                                                setIsLoading(false);
                                            }
                                        }}
                                    >
                                        {isLoading ? "Joining..." : (isLocked ? "Join Tournament" : "Lock Team to Join")}
                                    </Button>
                                ) : (
                                    <div className="bg-secondary p-4 rounded-md text-center">
                                        <p className="text-sm font-bold mb-2">Tournament Code:</p>
                                        <code className="bg-black text-white px-2 py-1 rounded select-all">
                                            {tournamentCode}
                                        </code>
                                        <p className="text-xs text-muted-foreground mt-2">
                                            Paste this code in the LoL Client to play.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

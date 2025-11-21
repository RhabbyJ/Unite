'use client'

import { useAccount, useConnect, useDisconnect } from 'wagmi'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { useState, useEffect } from 'react'

export function WalletConnect() {
    const { address, isConnected } = useAccount()
    const { connectors, connect } = useConnect()
    const { disconnect } = useDisconnect()
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
    }, [])

    if (!isMounted) return null

    if (isConnected) {
        return (
            <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-muted-foreground">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                </span>
                <Button variant="outline" onClick={() => disconnect()}>
                    Disconnect
                </Button>
            </div>
        )
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button>Connect Wallet</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Connect Wallet</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-2">
                    {connectors.map((connector) => (
                        <Button
                            key={connector.uid}
                            onClick={() => connect({ connector })}
                            variant="secondary"
                        >
                            {connector.name}
                        </Button>
                    ))}
                </div>
            </DialogContent>
        </Dialog>
    )
}

"use client"
import { useSession } from 'next-auth/react'
import { redirect, useRouter } from 'next/navigation'
import React, { useEffect } from 'react'

export default function Dashboard() {
  const { status } = useSession()
  useEffect(() => {
    if (status == "unauthenticated") {
      redirect("/")
    }
  }, [status])
  return (
    <div>
      this is dashboard
    </div>
  )
}

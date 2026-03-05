'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function discordlogin() {

const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [twoFactor, setTwoFactor] = useState('')
const [showTwoFactor, setShowTwoFactor] = useState(false)
const [isLoading, setIsLoading] = useState(false)

const router = useRouter()

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setIsLoading(true)

  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
        twoFactor: twoFactor || null,
      }),
    })

    if (response.ok) {
      router.push('/success')
    } else {
      alert('Login failed. Please try again.')
    }

  } catch (error) {
    console.error('Login error:', error)
    alert('An error occurred. Please try again.')
  } finally {
    setIsLoading(false)
  }
}

return (
<div>
{/* your entire UI here */}
</div>
)

}
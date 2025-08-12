import * as React from "react"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export default function ContactPage() {
  return (
    <>
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold mb-6 text-center">📬 Contact Me!</h1>

      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold">Send Us a Message</h2>
        </CardHeader>

        <CardContent className="space-y-4">
          <div>
            <label htmlFor="first name" className="block text-sm font-medium mb-1">First Name</label>
            <Input id="firstname" placeholder="Your First Name" />
          </div>

          <div>
            <label htmlFor="last name" className="block text-sm font-medium mb-1">Last Name</label>
            <Input id="lastname" placeholder="Your Last Name" />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
            <Input id="email" type="email" placeholder="you@example.com" />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-1">Message</label>
            <Textarea id="message" placeholder="Type your message here..." rows={5} />
          </div>
        </CardContent>

        <CardFooter>
          <Button type="submit">Send Message</Button>
        </CardFooter>
      </Card>
    </div>

    </>
  );
}
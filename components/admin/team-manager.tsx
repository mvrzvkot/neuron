"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"

interface TeamMember {
  id: string
  name: string
  role: string
  bio?: string
  image_url?: string
  email?: string
  order_index: number
  is_visible: boolean
}

export function TeamManager() {
  const [members, setMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const supabase = createClient()

  const emptyMember: TeamMember = {
    id: "",
    name: "",
    role: "",
    bio: "",
    image_url: "",
    email: "",
    order_index: 0,
    is_visible: true,
  }

  const fetchMembers = async () => {
    setLoading(true)
    const { data, error } = await supabase.from("team_members").select("*").order("order_index")

    if (!error && data) {
      setMembers(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchMembers()
  }, [])

  const handleSave = async (member: TeamMember) => {
    if (member.id) {
      await supabase.from("team_members").update(member).eq("id", member.id)
    } else {
      await supabase.from("team_members").insert([member])
    }

    fetchMembers()
    setEditingMember(null)
    setIsCreating(false)
  }

  const handleDelete = async (id: string) => {
    await supabase.from("team_members").delete().eq("id", id)
    fetchMembers()
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Zarządzanie zespołem</CardTitle>
              <CardDescription>Dodawaj i edytuj członków koła</CardDescription>
            </div>
            <Button onClick={() => setIsCreating(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Dodaj członka
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-center text-muted-foreground">Ładowanie...</p>
          ) : (
            <div className="space-y-4">
              {members.map((member) => (
                <div key={member.id} className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <h3 className="font-semibold">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={() => setEditingMember(member)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={() => handleDelete(member.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog
        open={isCreating || !!editingMember}
        onOpenChange={() => {
          setIsCreating(false)
          setEditingMember(null)
        }}
      >
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingMember ? "Edytuj członka" : "Dodaj członka"}</DialogTitle>
            <DialogDescription>Wypełnij informacje o członku zespołu</DialogDescription>
          </DialogHeader>
          <TeamMemberForm
            member={editingMember || emptyMember}
            onSave={handleSave}
            onCancel={() => {
              setIsCreating(false)
              setEditingMember(null)
            }}
          />
        </DialogContent>
      </Dialog>
    </>
  )
}

function TeamMemberForm({
  member,
  onSave,
  onCancel,
}: {
  member: TeamMember
  onSave: (member: TeamMember) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState(member)

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Imię i nazwisko</Label>
        <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
      </div>

      <div className="space-y-2">
        <Label>Rola / Stanowisko</Label>
        <Input value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} />
      </div>

      <div className="space-y-2">
        <Label>Bio</Label>
        <Textarea
          value={formData.bio || ""}
          onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label>Email</Label>
        <Input
          type="email"
          value={formData.email || ""}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label>URL zdjęcia</Label>
        <Input
          value={formData.image_url || ""}
          onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
        />
      </div>

      <div className="flex items-center justify-between">
        <Label>Widoczny na stronie</Label>
        <Switch
          checked={formData.is_visible}
          onCheckedChange={(checked) => setFormData({ ...formData, is_visible: checked })}
        />
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={onCancel}>
          Anuluj
        </Button>
        <Button onClick={() => onSave(formData)} disabled={!formData.name || !formData.role}>
          Zapisz
        </Button>
      </DialogFooter>
    </div>
  )
}

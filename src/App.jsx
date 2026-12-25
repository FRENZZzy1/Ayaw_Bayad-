import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import Login from './Login'
import Groups from './Groups'
import Dashboard from './Dashboard'
import Loader from './Loader'

export default function App() {
  const [session, setSession] = useState(null)
  const [groups, setGroups] = useState(null) // null = still loading
  const [active, setActive] = useState(null)
  const userId = session?.user.id

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  async function loadGroups() {
    const { data } = await supabase
      .from('group_members')
      .select('groups(id, name, invite_code)')
      .eq('user_id', userId)
    const list = (data ?? []).map(r => r.groups).filter(Boolean)
    setGroups(list)
    return list
  }

  // after login: reopen the last barkada you used, otherwise show the picker
  useEffect(() => {
    setGroups(null)
    setActive(null)
    if (!userId) return
    loadGroups().then(list => {
      const last = localStorage.getItem(`group:${userId}`)
      setActive(list.find(g => g.id === last) ?? null)
    })
  }, [userId])

  function pick(group) {
    localStorage.setItem(`group:${userId}`, group.id)
    setActive(group)
  }

  async function enter(groupId) {
    const list = await loadGroups()
    const group = list.find(g => g.id === groupId)
    if (group) pick(group)
  }

  if (!session) return <Login />
  if (groups === null) return <Loader text="Hinahanap ang mga barkada mo" />
  if (!active) return <Groups user={session.user} groups={groups} onPick={pick} onEnter={enter} />
  return <Dashboard key={active.id} user={session.user} group={active} onSwitch={() => setActive(null)} />
}
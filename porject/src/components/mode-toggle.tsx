import { useState } from "react"
import { useTheme } from "../contexts/theme-context"


export function ModeToggle() {
  const { setTheme } = useTheme()
  const [dark,setDark] = useState(false)

  return (
    <div>
        {dark ? <button className="button-primary" onClick={() => {setTheme("light");setDark(false)}}><i className="fa fa-moon-o" aria-hidden="true"></i></button> : <button className="button-primary" onClick={() => {setTheme("dark");setDark(true)}}><i className="fa fa-sun-o" aria-hidden="true"></i></button>}
    </div>
  )
}
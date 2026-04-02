import { useEffect, useState } from "react"

const ResizeComponent = () => {
  const [width, setWidth] = useState(window.innerWidth)

  useEffect(() => {
    const handleResize = () => {
      console.log("resizing...", window.innerWidth) 
      setWidth(window.innerWidth)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return <h2>Width: {width}</h2>
}

export default ResizeComponent
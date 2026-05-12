import style from "./nav.module.css"
function navbar() {
  return (
    <div className={style.bd}>
        <div><img src="/public/favicon.png" alt="" /></div>
        <div> 
        <p className={style}>Home</p>
        <p>Blog</p>
        <p>Contact</p>
      </div>
   
    </div>
  )
}

export default navbar

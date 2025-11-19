import '../styles/header.css'

const Header = ({ backArrow = true }) => {
  return (
    <>
      <header className="header">
        <div>
          <h1 className="dashboard-welcome-msg1">Hey there! Welcome to the Job Portal — let’s explore and find the job that matches you best!</h1>
        </div>
      </header>
    </>
  )
}

export default Header

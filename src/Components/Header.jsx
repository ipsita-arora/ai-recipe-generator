import chefImage from "/src/assets/image.png"
export default  function Header()
{
  return(
<header className="header">
    <img src={chefImage} alt="ChefImage" />
    <h1>Chef AI</h1>
</header>
  )
}

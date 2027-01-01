import remImage from '../assets/Rem.png'
import './Rem.css'

export function Rem() {
  return (
    <button className="rem" type="button" aria-label="Rem" title="Rem">
      <img src={remImage} alt="" />
    </button>
  )
}

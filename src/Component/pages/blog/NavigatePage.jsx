import React from 'react'
import { useLocation, useParams } from 'react-router-dom'

const NavigatePage = () => {
  const params = useParams();
  const location = useLocation();
  return (
    <div>
      <h2>This is Navigate Page using useNavigate hook</h2>
      <pre>{JSON.stringify(params, null, 2)}</pre>
      <pre>{JSON.stringify(location, null, 2)}</pre>
    </div>
  )
}

export default NavigatePage

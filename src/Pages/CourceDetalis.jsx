import React from 'react'
import {Link, useParams} from 'react-router-dom'

const CourceDetalis = () => {
    const params = useParams()
  return (
    <div>
      <h2 className='text-white'>{params.courceId} Cources Detalis</h2>
    </div>
  )
}

export default CourceDetalis

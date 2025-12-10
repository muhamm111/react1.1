import React, { useEffect, useState } from 'react'

const Users = () => {

  const [user, setUSer] = useState([])
  const Getuser = async () => {
    try {
      const response = await fetch('https://dummyjson.com/users')
      const data = await response.json()
      setUSer(data.users)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    Getuser()
  }, [])
  console.log(user);


  return (
    <div>

      <div className='flex items-center justify-center flex-wrap gap-3'>
        {user.map(item => (
          <div className="card bg-base-100 w-96 shadow-sm shadow-primary">
            <figure>
              <img
                src={item.image}
                alt="Shoes" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{item.firstName} {item.lastName} {item.maidenName}</h2>
              <p className="font-bold">{item.email}</p>
              <p className="font-bold">{item.phone}</p>
              <p>age: {item.age}</p>
              <p className="bg-white rounded-2xl font-bold w-max p-1 text-black  ">{item.gender}</p>

              <div className="card-actions justify-end">
                <button className="btn btn-primary">Buy Now</button>
              </div>
            </div>
          </div>
        ))}

      </div>

    </div>
  )
}

export default Users
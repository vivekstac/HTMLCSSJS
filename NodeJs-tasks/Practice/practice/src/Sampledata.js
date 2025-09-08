import React, { useState, useEffect } from 'react'

const Sampledata = () => {
  const [initialData, setInitialData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products")
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const jsonData = await response.json();
        setInitialData(jsonData.products);
      } catch (error) {
        setError(error.message);
      }
    }

    fetchData();
    // fetch("https://dummyjson.com/products")
    //   .then(response => response.json())
    //   .then(data => setInitialData(data.products))
    //   .catch(err => console.log(err))
  }, [])

  console.log(initialData, "initialData");


  return (
    <>
      {Array.isArray(initialData) && initialData.length > 0 ? (
        <ul>
          {initialData.map((item, index) =>
            <li key={item.id}>
              <div className=''>
                <span>{item.title}</span>
                <img src={item.images[1]} alt="" />
              </div>
            </li>
          )}

          {/* <div className='row'>
            <div className='col-3'></div>
            <div className='col-3'></div>
            <div className='col-3'></div>
            <div className='col-3'></div>
          </div> */}
        </ul>
      ) : (

        <p key={error}>{error}</p>
      )}
    </>
  );
}

export default Sampledata
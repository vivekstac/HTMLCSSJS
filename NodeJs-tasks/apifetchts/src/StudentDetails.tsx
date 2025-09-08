import React, { useEffect, useState } from 'react';

const STUDENTDETAILS_URL = 'https://matchilling-chuck-norris-jokes-v1.p.rapidapi.com/jokes/random';

interface SchoolData {
  schools: {
    name: string;
    languages: string[];
  }[];
}


// const url = 'https://matchilling-chuck-norris-jokes-v1.p.rapidapi.com/jokes/random';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     'X-RapidAPI-Key': '60edc6a8a0mshb96df994ad8dac7p12443ejsnc627164fd30c',
//     'X-RapidAPI-Host': 'matchilling-chuck-norris-jokes-v1.p.rapidapi.com'
//   }
// };

// try {
// 	const response = await fetch(url, options);
// 	const result = await response.text();
// 	console.log(result);
// } catch (error) {
// 	console.error(error);
// }

export default function StudentDetails() {
  const [schoolsData, setSchoolsData] = useState<SchoolData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(STUDENTDETAILS_URL);
        const data = (await response.json()) as SchoolData;
        setSchoolsData(data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1>School Details</h1>

      {schoolsData?.schools.map((school) => (
        <div key={school.name}>
          <strong>Name:</strong> {school.name} <br />
          <strong>Languages:</strong> {school.languages.join(', ')} <br />
          <hr />
        </div>
      ))}
    </div>
  );
}

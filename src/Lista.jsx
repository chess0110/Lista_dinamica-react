export default function Lista({ListaTxt}) {
  return (
    <>
      <ul>
        {ListaTxt.map((item,index)=>(
          <li key={index}>{item}</li>
          ))}
      </ul>
    </>
    )
}
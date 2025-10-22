import Hello from './Hello';  

function App() {

const name = "Taam"

  return (
    <div>
      <h1>Day la thang cha</h1>
        <Hello name={name} />  {/* <-- truyền dữ liệu cho con */}
        <h4>Browser's details: {navigator.userAgent}</h4>
    </div>
  )
}

export default App
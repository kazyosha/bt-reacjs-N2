function Hello({ name }) {
  return (
    <div style={{ border: '1px solid gray', marginTop: '10px', padding: '10px' }}>
      <h3>Con: Tôi nhận dữ liệu từ cha</h3>
      <p>Xin chào, tôi là cha {name}</p>  {/* <-- sử dụng dữ liệu nhận được */}
    </div>
  );
}export default Hello;
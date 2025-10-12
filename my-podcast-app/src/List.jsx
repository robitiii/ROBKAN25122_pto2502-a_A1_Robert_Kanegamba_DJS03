function List(){
    const fruits = ["apple","orange","banana","coconut","pineapple"];
    return (
        <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
    );
}
export default List;
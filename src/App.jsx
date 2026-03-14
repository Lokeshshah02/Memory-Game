import './App.css'
import MemoryGame from './components/memory-game'
// import {findMaxValueOfEquation} from './components/Debug_in_browser/findMaxValueFromEquation'
// import { RangeSumQuery } from './components/Debug_in_browser/Prefix-range-sum-query-immutable'

function App() {
//   const [count, setCount] = useState(0)

//   useEffect(() =>{
//       // console.log(findMaxValueOfEquation([[1,3],[2,0],[5,10],[6,-10]],  1))
//       const nums = [-2, 0, 3, -5, 2, -1];

// const obj = new RangeSumQuery(nums);

// console.log("sumRange(0,2):", obj.sumRange(0, 2)); // 1
// console.log("sumRange(2,5):", obj.sumRange(2, 5)); // -1
// console.log("sumRange(0,5):", obj.sumRange(0, 5)); // -3
//   },[])

  return (
    <>
     <MemoryGame/> 
    </>
  )
}

export default App

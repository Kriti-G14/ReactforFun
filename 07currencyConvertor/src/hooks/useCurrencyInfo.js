// function hello(){
//   return []
// }

// even the above example is too a custom hook...

import{useEffect,useState} from "react"
// useEffect is a hook that allows you to perform side effects in function components. It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount in React classes, but unified into a single API. it is bascially used for data fetching, setting up a subscription, and manually changing the DOM in React components. where as usestate is a hook that allows you to add state to functional components. It returns an array with two elements: the current state value and a function to update that state. You can use useState to manage local state in your components, and it can be used multiple times within a single component to manage different pieces of state.
// the difference between useEffect and useState is that useState is used to manage state in a functional component, while useEffect is used to perform side effects in a functional component. useState allows you to add state to your component, while useEffect allows you to perform actions that are not directly related to rendering, such as fetching data or subscribing to events.
function useCurrencyInfo(currency){
  const [data, setData] = useState({})
    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res) => res.json())
        .then((res) => setData(res[currency]))
        console.log(data);
    }, [currency])
    console.log(data);
    return data
}

export default useCurrencyInfo;
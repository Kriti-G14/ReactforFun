 
 function customRender(reactElement, container) {
  const domElement = document.createElement(reactElement.type)
  domElement.innerHTML = reactElement.children
  for(const prop in reactElement.props) {
    if(prop === "children") continue;
    domElement.setAttribute(prop, reactElement.props[prop]);
  }
  container.appendChild(domElement)
}



/*function customRender(reactElement, container) {
  const domElement = document.createElement(reactElement.type)
  domElement.innerHTML = reactElement.children
  domElement.setAttribute('href', reactElement.props.href)
  domElement.setAttribute('target', reactElement.props.target)
  container.appendChild(domElement)
}*/

// **** this is a not a so good code as it can be optimisd with loops 

const reactElement = {
  type: 'a',
  props:{
    href: 'https://google.com',
    target: '_blank'
  },
  children: 'click me to visit Google'
}

const mainContainer = document.querySelector('#root')

customRender(reactElement,mainContainer)

// what to inject-reactElement, where to inject-container

// basically what we are doing is we are creating a function that takes in a react element and a container and then it creates a dom element based on the type of the react element and then it sets the innerHTML of the dom element to the children of the react element and then it sets the attributes of the dom element to the props of the react element and then it appends the dom element to the container.

// that element tree or graph kept on developing with this

import { Component, useState } from 'react'
import './App.css'
// class 형 컴포넌트
// extends Component : react 에서 제공하는 컴포넌트들을 상속받은 클래스 라는 뜻
export default class App extends Component {

  state = {
    todoData = [
    {
      id: "1",
      title: "공부하기",
      completed: true,
    },
    {
      id: "2",
      title: "청소하기",
      completed: true,
    }
  ]
  }

  

  btnStyle = {
    color: '#fff',
    border: 'none',
    padding: '5px 9px',
    borderRadius: '50%',
    cursor: 'pointer',
    float: 'right'
  }

  // 함수 형식으로 가져오는 방법
  getStyle = () => {
    return {
      padding: '10px',
      borderBottom: '1px #ccc dotted',
      textDecoration: 'none',

    }
  }

  // 클릭 함수 호출
  handleClick = (id) => {
    console.log(id);
    let newTodoData = this.todoData.filter((data)=> data.id !== id)
    // 같은 건 없애야 하니 다른것만 배열에 넣어줌

     this.setState() // 업데이트. 
  }

  render() {
    return (
      <div className='container'>
        <div className='todoBlock'>
          <div className='title'>
            할 일 목록
          </div>

          {
            this.todoData.map((data) => (
              <div key={data.id} style={this.getStyle()}>
                <input type='checkbox' defaultChecked={false} />
                {data.title}
                <button style={this.btnStyle} onClick={() => this.state.todoDatahandleClick(data.id)}>X</button>
                {/* this.handleClick 으로 하거나 () => this.handleClick() 
                  어떤 걸 알려줄지 알려주기 위해 data.id 를 인수로 전해줌.*/}
              </div>
            ))
          }
        </div>
      </div>
    )
  }
}

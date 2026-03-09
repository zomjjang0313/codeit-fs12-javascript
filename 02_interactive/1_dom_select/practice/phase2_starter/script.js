// =============================================
// Phase 2: 항목 추가 + 삭제
// =============================================

const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const remainingCount = document.getElementById("remaining-count");

// 남은 항목 수 업데이트 함수
function updateCount() {
  // 힌트: todoList.children.length 를 활용하세요
  // 여기에 코드를 작성하세요 ↓
  remainingCount.textContent = todoList.children.length;
  console.log("현재 개수:", todoList.children.length);
}

// 할 일 추가 함수
function addTodo() {
  if (addBtn.value.trim() === "") {
    alert("항목을 입력하세요!");
    return;
  }
  if (value === "") {
    return;
  }

  // span 생성 로직 추가

  const span = document.createElement("span");
  span.textContent = todoInput.value;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "삭제";
  deleteBtn.className = "btn-delete";

  // 삭제 시에도 카운트 업데이트가 필요합니다 (현업 로직)
  deleteBtn.onclick = function () {
    li.remove();
    updateCount();
  };

  li.appendChild(span);
  li.appendChild(deleteBtn);
  todoList.appendChild(li);

  todoInput.value = "";
  todoInput.focus();

  // 추가 후 카운트 업데이트 호출
  updateCount();
}

// 3. 버튼에 이벤트 연결 (가장 중요!)
addBtn.addEventListener("click", addTodo);

// 엔터 키 대응 (사용자 경험 개선)
todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTodo();
});

// 빈 값이면 아무것도 하지 않기
// 미션: 아래를 채워서 li 항목을 만들고 목록에 추가해보세요
// ① li 요소 만들기
// const li = ...
// ② span 요소 만들기 + 텍스트 넣기
// const span = ...
// ③ 삭제 버튼 만들기
// const deleteBtn = ...
// deleteBtn.textContent = '삭제'
// deleteBtn.className = 'btn-delete'

// ④ 삭제 버튼 클릭 시 li 삭제 + 카운트 업데이트
// deleteBtn.addEventListener('click', function() {
//     ...
// });
// ⑤ li에 span, deleteBtn 붙이기
// li.appendChild(...)
// li.appendChild(...)
// ⑥ todoList에 li 추가하기
// todoList.appendChild(...)
// ⑦ 입력창 비우기
// ⑧ 카운트 업데이트
// 추가 버튼 클릭 이벤트
addBtn.addEventListener("click", addTodo);

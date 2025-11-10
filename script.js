const buttons = document.querySelectorAll('.tasks');
const Tasks_Left = document.getElementById('task-left');
const navBarCount = document.getElementById('navBarCount');
const HistoriLog = document.getElementById('Histori-log');


let TaskRemaining = 6;
let NavBarCount = 23;
let completed = 0;

        for (const button of buttons) {
            button.addEventListener("click", function (event) {
                const taskname = button.parentElement.parentElement.parentElement.childNodes[1].childNodes[3].innerText;
                alert(`Board updated Successfully`);
                TaskRemaining =TaskRemaining - 1;
                Tasks_Left.innerText ="0"+ TaskRemaining;
                NavBarCount =NavBarCount + 1;
                navBarCount.innerText = NavBarCount;
                const now = new Date();
                const nowdateTime = now.toLocaleTimeString();
                const logHistory = document.createElement("p");
                logHistory.className = "bg-[#F4F7FF] p-1 rounded-lg font-[Poppins] text-left font-normal opacity-70 text-[#000000] text-xs";
                logHistory.innerHTML = `You have completed the task ${taskname} at ${nowdateTime}`;
                HistoriLog.appendChild(logHistory);
                event.target.disabled = true;
                event.target.classList.add("opacity-50", "cursor-not-allowed");
                completed = completed + 1;

                if (completed === 6){
                    alert("congrates!!! You have completed all the current task");
                }
                
            })
        }
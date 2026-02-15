
function TodoList ({task}){

    return(
        <div className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100">
    
    {/* Priority accent bar */}
    <div className={`absolute top-0 left-0 w-1.5 h-full rounded-l-2xl
        ${task.priority === 'High' ? 'bg-rose-500' :
          task.priority === 'Medium' ? 'bg-amber-400' :
          'bg-emerald-400'}`}
    />

    <div className="p-5 pl-6">

        {/* Header row - title + status badge */}
        <div className="flex items-start justify-between gap-3 mb-3">
            <h2 className="text-base font-semibold text-slate-800 leading-snug line-clamp-2">
                {task.title}
            </h2>
            <span className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-full
                ${task.status === 'Completed'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-700'}`}>
                {task.status}
            </span>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-4">
            {task.description || 'No description provided.'}
        </p>

        {/* Footer row - priority + actions */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full
                    ${task.priority === 'High' ? 'bg-rose-500' :
                      task.priority === 'Medium' ? 'bg-amber-400' :
                      'bg-emerald-400'}`}
                />
                <span className="text-xs text-slate-400 font-medium">
                    {task.priority} Priority
                </span>
            </div>

            <div className="flex gap-2">
                <button className="text-xs font-medium px-3 py-1.5 rounded-lg
                    bg-slate-100 text-slate-600
                    hover:bg-blue-50 hover:text-blue-600
                    transition-colors duration-200">
                    Edit
                </button>
                <button className="text-xs font-medium px-3 py-1.5 rounded-lg
                    bg-slate-100 text-slate-600
                    hover:bg-rose-50 hover:text-rose-600
                    transition-colors duration-200">
                    Delete
                </button>
            </div>
        </div>

    </div>
</div>
    )

}
export default TodoList;
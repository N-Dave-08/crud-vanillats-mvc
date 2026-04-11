[ 1. ENTRY POINT ]
               |
               v
    +--------------------------+
    |  new TaskController()    | <--- We pass in "new Model" and "new View"
    +------------+-------------+
                 |
                 | (Constructor triggers)
                 v
    +--------------------------+        +-----------------------+
    |   CONTROLLER             |        |       MODEL           |
    |  onTaskListChanged() ----+------->|      getTask()        |
    +------------+-------------+        +-----------+-----------+
                 ^                                  |
                 |          (Returns Data)          |
                 +----------------------------------+
                 |
                 | (Sends Data to View)
                 v
    +--------------------------+        +-----------------------+
    |       VIEW               |        |      BROWSER DOM      |
    |   renderTask(tasks)      |        |   <ul id="task-list"> |
    |          |               |        |          |            |
    |   .map().join("") -------+------->|   <li>task 1</li>     |
    +--------------------------+        +-----------------------+
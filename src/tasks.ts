export type TaskData = {
  id: number
  is_checked: boolean
  header: string
  content: string
}

export const tasks: TaskData[] = 
    [
        {
            id: 1,
            is_checked: false,
            header: "Laundry",
            content: "Grab cash to exchange for coins"
        },
        {
            id: 2,
            is_checked: true,
            header: "Dishes",
            content: "Wash all dishes in the sink"
        },
        {
            id: 3,
            is_checked: false,
            header: "Groceries",
            content: "Buy vegetables and milk"
        },
        {
            id: 4,
            is_checked: true,
            header: "Emails",
            content: "Respond to urgent messages"
        }

    ]

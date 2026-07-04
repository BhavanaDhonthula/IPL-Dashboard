import React from 'react'
import {PieChart, Pie, Cell, Tooltip, Legend} from 'recharts'

const COLORS = ['#0088FE', '#00C49F', '#FFBB28']

const RenderPieChart = ({recentMatchDetails = []}) => {
  let won = 0
  let lost = 0
  let draw = 0

  recentMatchDetails.forEach(match => {
    if (match.matchStatus === 'Won') {
      won += 1
    } else if (match.matchStatus === 'Lost') {
      lost += 1
    } else {
      draw += 1
    }
  })

  const data = [
    {name: 'Won', value: won},
    {name: 'Lost', value: lost},
    {name: 'Draw', value: draw},
  ]

  return (
    <div style={{width: '100%', height: 400}}>
      <PieChart width={400} height={400}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={120}
          label
        >
          {data.map((entry, index) => (
            <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  )
}

export default RenderPieChart

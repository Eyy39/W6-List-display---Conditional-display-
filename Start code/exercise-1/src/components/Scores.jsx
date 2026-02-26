export default function Scores({courseName, courseResults}){
    return(
        <div className="scores">
          <h1>{courseName}</h1>

          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {courseResults.map((result, index) => {
                    return(
                        <tr key={index}>
                            <td>{result.firstName}</td>
                            <td>{result.lastName}</td>
                            <td className={result.score < 50 ? "warning" : ""}>{result.score}</td>
                        </tr>
                    )
                })}

            </tbody>
          </table>

          <div className="total-score">
            <div className="total">
                <div className="avg">Average</div>
                <div className="min">Min</div>
                <div className="max">Max</div>
            </div>
            <div className="score">
                <div className="avg">{courseResults.length > 0 ? Math.round(courseResults.reduce((sum, student) => sum + student.score, 0) / courseResults.length * 100) / 100 : 0}</div>
                <div className="min">{Math.min(...courseResults.map(student => student.score))}</div>
                <div className="max">{Math.max(...courseResults.map(student => student.score))}</div>
            </div>
          </div>

          
        </div>
        
        
    )

}
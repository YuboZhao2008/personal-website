import { profile } from "@/data/profile";
import { Sheet } from "@/components/pad/sheet";

export function ResultsSheet() {
  return (
    <Sheet id="results" title="Results">
      <div className="table-wrap">
        <table className="ruled-table results-table">
          <caption className="visually-hidden">Competitive results and honours</caption>
          <thead>
            <tr>
              <th scope="col">No.</th>
              <th scope="col">Event</th>
              <th scope="col">Year</th>
              <th scope="col">Result</th>
              <th scope="col">Detail</th>
            </tr>
          </thead>
          <tbody>
            {profile.achievements.map((item, index) => (
              <tr key={item.id} id={`result-${item.id}`}>
                <td className="ruled-table__no">{String(index + 1).padStart(2, "0")}</td>
                <th scope="row" className="results-table__event">
                  {item.title}
                </th>
                <td>{item.year ?? "—"}</td>
                <td>
                  <strong className="results-table__result">{item.result}</strong>
                </td>
                <td className="results-table__detail">
                  {item.detail}
                  {item.resultDetail ? (
                    <>
                      <br />
                      <span className="results-table__sub">{item.resultDetail}</span>
                    </>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Sheet>
  );
}

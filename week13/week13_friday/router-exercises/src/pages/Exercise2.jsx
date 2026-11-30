import { Link, useParams } from 'react-router-dom'

// The answer to Exercise 2, rendered by <Route path="/products/:productId/reviews/:reviewId">.
export function ReviewDetail() {
  const { productId, reviewId } = useParams()
  // /products/42/reviews/7 -> productId="42", reviewId="7" (always strings; use Number(productId) for a number)
  return (
    <section className="qa" aria-labelledby="rd">
      <h2 id="rd">
        Review {reviewId} for Product {productId}
      </h2>
      <p>
        useParams() returned <code>{JSON.stringify({ productId, reviewId })}</code>. Both values are strings; the sum of
        the two as numbers would be {Number(productId) + Number(reviewId)}.
      </p>
      <p>
        <Link to="/ex2">← Back to Exercise 2</Link>
      </p>
    </section>
  )
}

export default function Exercise2() {
  return (
    <>
      <h1>Exercise 2</h1>
      <section className="qa" aria-labelledby="q2">
        <h2 id="q2">Read two URL parameters</h2>
        <p>
          You have a route <code>/products/:productId/reviews/:reviewId</code>. Write the <code>useParams</code> call to
          read both parameters.
        </p>
        <details open>
          <summary>Show answer</summary>
          <pre>
            <code>{`import { useParams } from 'react-router-dom'

function ReviewDetail() {
  const { productId, reviewId } = useParams()
  // /products/42/reviews/7  ->  productId="42", reviewId="7"
  return <h2>Review {reviewId} for Product {productId}</h2>
}`}</code>
          </pre>
          <p>
            Note: <code>useParams</code> returns strings. Convert with <code>Number(productId)</code> if you need a number.
          </p>
        </details>
        <div className="demo">
          <h3>Try it</h3>
          <ul>
            <li>
              <Link to="/products/42/reviews/7">/products/42/reviews/7</Link>
            </li>
            <li>
              <Link to="/products/5/reviews/12">/products/5/reviews/12</Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}

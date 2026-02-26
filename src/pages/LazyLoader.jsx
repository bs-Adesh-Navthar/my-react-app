import { lazy, Suspense, useState } from "react"

export default function LazyLoading() {
    const [load, setLoad] = useState(false)
    const Child = lazy(()=>import("../components/ChildLazyLoader"))

    return (
        <div>
            <h1>Lazy Loading</h1>
            {load ? <Suspense fallback={ <h3>Loading</h3> }> <Child /></Suspense>  : null}
            <button onClick={() => setLoad(true)}>Load Child</button>
        </div>
    )
}
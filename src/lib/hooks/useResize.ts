import { useEffect, type DependencyList } from "react";
import { Resizer } from "@/lib/resize";

const useResize = (callback: () => void) => {
	useEffect(() => {
		callback();
		Resizer.add(callback);

		return () => {
			Resizer.remove(callback);
			Resizer.dispose();
		};
	});
};

export default useResize;

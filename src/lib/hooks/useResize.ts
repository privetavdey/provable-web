import { useEffect } from "react";
import { Resizer } from "@/lib/resize";

const useResize = (callback: () => void) => {
	useEffect(() => {
		callback();
		const unsubscribe = Resizer.add(callback);

		return () => {
			unsubscribe();
		};
	});
};

export default useResize;

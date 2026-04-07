export class CoreUtils {
	static isEmptyString(value) {
		if (!value) {
			return true;
		}

		return !(value.trim().length > 0);
	}
}

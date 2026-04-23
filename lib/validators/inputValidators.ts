export type FilterFn = (value: string) => string;
export type ValidateFn = (value: string) => string | undefined;

export interface InputValidator {
  /** 입력값에서 허용되지 않는 문자를 제거해 반환 */
  filter?: FilterFn;
  /** 입력값을 검사해 오류 메시지를 반환, 정상이면 undefined */
  validate?: ValidateFn;
}

// ─── 패턴 validator (filter: 잘못된 글자 즉시 제거) ───────────────────────────

export const koreanOnly: InputValidator = {
  filter: (value) => value.replace(/[^가-힣ㄱ-ㅎㅏ-ㅣ\s]/g, ""),
};

export const numberOnly: InputValidator = {
  filter: (value) => value.replace(/[^0-9]/g, ""),
};

export const koreanEnglishOnly: InputValidator = {
  filter: (value) => value.replace(/[^가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z\s]/g, ""),
};

// ─── 메시지 validator (validate: 오류 메시지 표시) ────────────────────────────

export const required: InputValidator = {
  validate: (value) => {
    if (!value.trim()) return "필수 입력 항목입니다.";
  },
};

export const minLength = (min: number): InputValidator => ({
  validate: (value) => {
    if (value && value.length < min) return `${min}자 이상 입력해주세요.`;
  },
});

export const email: InputValidator = {
  validate: (value) => {
    if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return "올바른 이메일 형식이 아닙니다.";
    }
  },
};

// ─── 조합 유틸 ────────────────────────────────────────────────────────────────

export const combine = (...validators: InputValidator[]): InputValidator => ({
  filter: (value) =>
    validators.reduce((v, validator) => validator.filter?.(v) ?? v, value),
  validate: (value) => {
    for (const v of validators) {
      const error = v.validate?.(value);
      if (error) return error;
    }
  },
});

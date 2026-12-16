
export const isFreeCaseGift = item => item?.free_rule === 'case_free' || item?.['из_кейса_дня'] === true || item?.free_case === true
  || item?.free_origin === 'case_free'
  || /^(?:cs:)?podarok-dnya$/.test(item?.case_code || item?.case || item?.['кейс'] || '');

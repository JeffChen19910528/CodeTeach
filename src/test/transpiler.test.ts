import { describe, it, expect } from "vitest";
import {
  preprocessJava,
  preprocessSQL,
  mapType,
  transpileParams,
  transpileExpr,
  transpileVBtoCS,
} from "../engines/pistonRunner";

// ── preprocessJava ────────────────────────────────────────────────────────────

describe("preprocessJava", () => {
  it("移除 public class 的 public 修飾詞", () => {
    expect(preprocessJava("public class Main {}")).toBe("class Main {}");
  });

  it("允許 public class Hello", () => {
    expect(preprocessJava("public class Hello {}")).toBe("class Hello {}");
  });

  it("不含 public class 時不改變程式碼", () => {
    const code = "class Main { public static void main(String[] args) {} }";
    expect(preprocessJava(code)).toBe(code);
  });

  it("處理多個 public class（邊界情況）", () => {
    const code = "public class A {} public class B {}";
    expect(preprocessJava(code)).toBe("class A {} class B {}");
  });

  it("public interface 不受影響（只針對 class）", () => {
    const code = "public interface MyInterface {}";
    expect(preprocessJava(code)).toBe("public interface MyInterface {}");
  });
});

// ── preprocessSQL ─────────────────────────────────────────────────────────────

describe("preprocessSQL", () => {
  it("在 SQL 程式碼前加上 .headers on 和 .mode column", () => {
    const result = preprocessSQL("SELECT 1;");
    expect(result).toBe(".headers on\n.mode column\nSELECT 1;");
  });

  it("空字串也加前置設定", () => {
    const result = preprocessSQL("");
    expect(result).toBe(".headers on\n.mode column\n");
  });

  it("不修改原始 SQL 內容", () => {
    const sql = "CREATE TABLE t (id INTEGER);\nSELECT * FROM t;";
    const result = preprocessSQL(sql);
    expect(result).toContain(sql);
    expect(result.startsWith(".headers on")).toBe(true);
  });
});

// ── mapType ───────────────────────────────────────────────────────────────────

describe("mapType", () => {
  it.each([
    ["Integer", "int"],
    ["Long", "long"],
    ["Double", "double"],
    ["Single", "float"],
    ["String", "string"],
    ["Boolean", "bool"],
    ["Char", "char"],
    ["Object", "object"],
    ["Decimal", "decimal"],
    ["Byte", "byte"],
    ["Short", "short"],
  ])("VB 型別 %s → C# 型別 %s", (vbType, csType) => {
    expect(mapType(vbType)).toBe(csType);
  });

  it("未知型別回傳小寫版本", () => {
    expect(mapType("CustomClass")).toBe("customclass");
  });
});

// ── transpileParams ───────────────────────────────────────────────────────────

describe("transpileParams", () => {
  it("空參數字串回傳空字串", () => {
    expect(transpileParams("")).toBe("");
  });

  it("單一參數正確轉換", () => {
    expect(transpileParams("n As Integer")).toBe("int n");
  });

  it("多個參數以逗號分隔", () => {
    expect(transpileParams("x As Double, s As String")).toBe("double x, string s");
  });

  it("Boolean 參數正確映射", () => {
    expect(transpileParams("flag As Boolean")).toBe("bool flag");
  });

  it("前後空白不影響結果", () => {
    expect(transpileParams("  n As Integer  ")).toBe("int n");
  });
});

// ── transpileExpr ─────────────────────────────────────────────────────────────

describe("transpileExpr", () => {
  it("And → &&", () => {
    expect(transpileExpr("x And y")).toBe("x && y");
  });

  it("Or → ||", () => {
    expect(transpileExpr("x Or y")).toBe("x || y");
  });

  it("Not → !", () => {
    expect(transpileExpr("Not x")).toBe("!x");
  });

  it("True → true", () => {
    expect(transpileExpr("True")).toBe("true");
  });

  it("False → false", () => {
    expect(transpileExpr("False")).toBe("false");
  });

  it("Mod → %", () => {
    expect(transpileExpr("x Mod 2")).toBe("x % 2");
  });

  it("CStr(x) → x.ToString()", () => {
    expect(transpileExpr("CStr(n)")).toBe("n.ToString()");
  });

  it("CInt(x) → Convert.ToInt32(x)", () => {
    expect(transpileExpr("CInt(val)")).toBe("Convert.ToInt32(val)");
  });

  it("CDbl(x) → Convert.ToDouble(x)", () => {
    expect(transpileExpr("CDbl(val)")).toBe("Convert.ToDouble(val)");
  });

  it("Len(s) → s.Length", () => {
    expect(transpileExpr("Len(str)")).toBe("str.Length");
  });

  it("UBound(arr) → arr.Length - 1", () => {
    expect(transpileExpr("UBound(arr)")).toBe("arr.Length - 1");
  });

  it("<> → !=", () => {
    expect(transpileExpr("x <> y")).toBe("x != y");
  });

  it("複合表達式 And + Not 同時處理", () => {
    const result = transpileExpr("Not x And True");
    expect(result).toBe("!x && true");
  });

  it("Console.WriteLine 保持不變", () => {
    expect(transpileExpr("Console.WriteLine(x)")).toBe("Console.WriteLine(x)");
  });
});

// ── transpileVBtoCS（整合測試）────────────────────────────────────────────────

describe("transpileVBtoCS 整合測試", () => {
  it("Module + Sub Main 生成合法 C# 框架", () => {
    const vb = `Module Program
  Sub Main()
    Console.WriteLine("hello")
  End Sub
End Module`;
    const cs = transpileVBtoCS(vb);
    expect(cs).toContain("public class Program");
    expect(cs).toContain("public static void Main(string[] args)");
    expect(cs).toContain('Console.WriteLine("hello")');
  });

  it("Dim 變數宣告正確轉換", () => {
    const vb = `Module M
  Sub Main()
    Dim x As Integer = 5
    Dim s As String = "hi"
  End Sub
End Module`;
    const cs = transpileVBtoCS(vb);
    expect(cs).toContain("int x = 5;");
    expect(cs).toContain('string s = "hi";');
  });

  it("If / Else / End If 正確轉換", () => {
    const vb = `Module M
  Sub Main()
    If x > 0 Then
      Console.WriteLine("pos")
    Else
      Console.WriteLine("neg")
    End If
  End Sub
End Module`;
    const cs = transpileVBtoCS(vb);
    expect(cs).toContain("if (x > 0)");
    expect(cs).toContain("} else {");
  });

  it("For 迴圈正確轉換", () => {
    const vb = `Module M
  Sub Main()
    For i = 1 To 5
      Console.WriteLine(i)
    Next
  End Sub
End Module`;
    const cs = transpileVBtoCS(vb);
    expect(cs).toContain("for (int i = 1; i <= 5; i++)");
  });

  it("For 迴圈含 Step 正確轉換", () => {
    const vb = `Module M
  Sub Main()
    For i = 0 To 10 Step 2
      Console.WriteLine(i)
    Next
  End Sub
End Module`;
    const cs = transpileVBtoCS(vb);
    expect(cs).toContain("i += 2");
  });

  it("While 迴圈正確轉換", () => {
    const vb = `Module M
  Sub Main()
    While x > 0
      Console.WriteLine(x)
    Wend
  End Sub
End Module`;
    const cs = transpileVBtoCS(vb);
    expect(cs).toContain("while (x > 0)");
  });

  it("Return 陳述式正確轉換", () => {
    const vb = `Module M
  Function Add(a As Integer, b As Integer) As Integer
    Return a + b
  End Function
  Sub Main()
  End Sub
End Module`;
    const cs = transpileVBtoCS(vb);
    expect(cs).toContain("return a + b;");
  });

  it("單行註解 ' 轉為 //", () => {
    const vb = `Module M
  Sub Main()
    ' This is a comment
  End Sub
End Module`;
    const cs = transpileVBtoCS(vb);
    expect(cs).toContain("// This is a comment");
  });

  it("Imports 轉為 using", () => {
    const vb = `Imports System.Collections.Generic
Module M
  Sub Main()
  End Sub
End Module`;
    const cs = transpileVBtoCS(vb);
    expect(cs).toContain("using System.Collections.Generic;");
  });

  it("ElseIf 正確轉換為 } else if (", () => {
    const vb = `Module M
  Sub Main()
    If x > 0 Then
      Console.WriteLine("pos")
    ElseIf x < 0 Then
      Console.WriteLine("neg")
    End If
  End Sub
End Module`;
    const cs = transpileVBtoCS(vb);
    expect(cs).toContain("} else if (x < 0)");
  });

  it("輸出的 C# 程式碼不含 VB 關鍵字", () => {
    const vb = `Module M
  Sub Main()
    Dim n As Integer = 10
    If n Mod 2 = 0 Then
      Console.WriteLine("even")
    End If
  End Sub
End Module`;
    const cs = transpileVBtoCS(vb);
    expect(cs).not.toContain(" Mod ");
    expect(cs).not.toContain("Dim ");
    expect(cs).not.toContain("End If");
  });
});

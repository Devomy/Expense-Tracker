package com.expensetracker.expensetracker.controller;

import com.expensetracker.expensetracker.model.Expense;
import com.expensetracker.expensetracker.service.ExpenseService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    private final ExpenseService expenseService;

    @Autowired
    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    @GetMapping
    public List<Expense> getAllExpenses() {
        return expenseService.getAllExpenses();
    }

    @PostMapping
    public Expense addExpense(@Valid @RequestBody Expense expense) {
        return expenseService.addExpense(expense);
    }

    @PutMapping("/{id}")
    public Expense updateExpense(@PathVariable Long id, @RequestBody Expense expense) {
        return expenseService.updateExpense(id, expense);
    }

    @DeleteMapping("/{id}")
    public void deleteExpense(@PathVariable Long id) {
        expenseService.deleteExpense(id);
    }

    @GetMapping("/search")
    public ResponseEntity<List<Expense>> searchExpenses(@RequestParam String keyword) {
        return ResponseEntity.ok(expenseService.searchByDescription(keyword));
    }

    @GetMapping("/category")
    public ResponseEntity<List<Expense>> getByCategory(@RequestParam String category) {
        return ResponseEntity.ok(expenseService.getByCategory(category));
    }

    @GetMapping("/report")
    public ResponseEntity<Map<String, Object>> generateReport() {
        List<Expense> expenses = expenseService.getAllExpenses();
        Map<String, Object> report = new HashMap<>();
        report.put("title", "Expense Report");
        report.put("generatedAt", LocalDateTime.now());
        report.put("totalExpenses", expenses.size());
        report.put("data", expenses);
        return ResponseEntity.ok(report);
    }


}

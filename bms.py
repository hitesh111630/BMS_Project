# import tkinter as tk
# from tkinter import ttk
# import random
# import time

# # App constants
# WINDOW_WIDTH = 1100
# WINDOW_HEIGHT = 700
# REFRESH_MS = 1000

# # Colors
# COLOR_BG = "#0f1419"
# COLOR_PANEL = "#121920"
# COLOR_CARD = "#18222b"
# COLOR_TEXT = "#d8e1e8"
# COLOR_MUTED = "#94a3b8"
# COLOR_ACCENT = "#55e7f0"
# COLOR_GOOD = "#3de5a4"
# COLOR_WARN = "#ffd166"
# COLOR_BAD = "#ef476f"

# class BMSApp(tk.Tk):
#     def __init__(self):
#         super().__init__()
#         self.title("Battery Management System Dashboard")
#         self.geometry(f"{WINDOW_WIDTH}x{WINDOW_HEIGHT}")
#         self.configure(bg=COLOR_BG)
#         self.resizable(False, False)

#         self._build_style()
#         self._build_layout()

#     def _build_style(self):
#         style = ttk.Style(self)
#         style.theme_use("clam")
#         style.configure("TFrame", background=COLOR_BG)
#         style.configure("Card.TFrame", background=COLOR_CARD, relief="flat")
#         style.configure("Title.TLabel", background=COLOR_CARD, foreground=COLOR_TEXT, font=("Segoe UI", 16, "bold"))
#         style.configure("Text.TLabel", background=COLOR_CARD, foreground=COLOR_TEXT, font=("Segoe UI", 12))
#         style.configure("Muted.TLabel", background=COLOR_CARD, foreground=COLOR_MUTED, font=("Segoe UI", 10))
#         style.configure("Big.TLabel", background=COLOR_CARD, foreground=COLOR_ACCENT, font=("Segoe UI", 48, "bold"))
#         style.configure("Accent.TLabel", background=COLOR_CARD, foreground=COLOR_ACCENT, font=("Segoe UI", 12))
#         style.configure("Good.TLabel", background=COLOR_CARD, foreground=COLOR_GOOD, font=("Segoe UI", 12, "bold"))
#         style.configure("Warn.TLabel", background=COLOR_CARD, foreground=COLOR_WARN, font=("Segoe UI", 12, "bold"))
#         style.configure("Bad.TLabel", background=COLOR_CARD, foreground=COLOR_BAD, font=("Segoe UI", 12, "bold"))
#         style.configure("TButton", background=COLOR_CARD, foreground=COLOR_TEXT, font=("Segoe UI", 11), relief="flat")

#     def _card(self, parent, row, col, rowspan=1, colspan=1, pad=(12, 12)):
#         frame = ttk.Frame(parent, style="Card.TFrame")
#         frame.grid(row=row, column=col, rowspan=rowspan, columnspan=colspan, sticky="nsew", padx=pad[0], pady=pad[1])
#         return frame

#     def _build_layout(self):
#         grid = ttk.Frame(self)
#         grid.pack(fill="both", expand=True, padx=16, pady=16)

#         for i in range(3):
#             grid.columnconfigure(i, weight=1, uniform="col")
#         for i in range(3):
#             grid.rowconfigure(i, weight=1, uniform="row")

#         # Battery Status
#         self.card_status = self._card(grid, 0, 0)
#         self._build_status(self.card_status)

#         # Individual Cells
#         self.card_cells = self._card(grid, 0, 1)
#         self._build_cells(self.card_cells)

#         # Charging/Discharging chart (canvas placeholder)
#         self.card_chart = self._card(grid, 0, 2)
#         self._build_chart(self.card_chart)

#         # Alerts and Diagnostics
#         self.card_alerts = self._card(grid, 1, 0)
#         self._build_alerts(self.card_alerts)

#         # Power Flow
#         self.card_power = self._card(grid, 1, 1)
#         self._build_power(self.card_power)

#         # Energy Usage
#         self.card_usage = self._card(grid, 1, 2)
#         self._build_usage(self.card_usage)

#         # Spacer bottom row for future controls
#         self.card_controls = self._card(grid, 2, 0, colspan=3)
#         self._build_controls(self.card_controls)

#     def _title(self, parent, text):
#         ttk.Label(parent, text=text, style="Title.TLabel").pack(anchor="w", padx=16, pady=(16, 8))

#     def _build_status(self, parent):
#         self._title(parent, "Battery Status")
#         top = ttk.Frame(parent, style="Card.TFrame")
#         top.pack(fill="x", padx=16)
#         self.lbl_soc = ttk.Label(top, text="76%", style="Big.TLabel")
#         self.lbl_soc.pack(side="left")

#         grid = ttk.Frame(parent, style="Card.TFrame")
#         grid.pack(fill="x", padx=16, pady=12)
#         ttk.Label(grid, text="Voltage", style="Muted.TLabel").grid(row=0, column=0, sticky="w")
#         ttk.Label(grid, text="Temperature", style="Muted.TLabel").grid(row=0, column=1, sticky="w")
#         ttk.Label(grid, text="Health", style="Muted.TLabel").grid(row=0, column=2, sticky="w")
#         self.lbl_voltage = ttk.Label(grid, text="12.5 V", style="Text.TLabel")
#         self.lbl_temp = ttk.Label(grid, text="34 °C", style="Text.TLabel")
#         self.lbl_health = ttk.Label(grid, text="Good", style="Good.TLabel")
#         self.lbl_voltage.grid(row=1, column=0, sticky="w", pady=(4,0))
#         self.lbl_temp.grid(row=1, column=1, sticky="w", pady=(4,0))
#         self.lbl_health.grid(row=1, column=2, sticky="w", pady=(4,0))

#     def _build_cells(self, parent):
#         self._title(parent, "Individual Cells")
#         body = ttk.Frame(parent, style="Card.TFrame")
#         body.pack(fill="both", expand=True, padx=16, pady=(0,16))
#         self.cell_labels = []
#         for i in range(4):
#             row = ttk.Frame(body, style="Card.TFrame")
#             row.pack(fill="x", pady=6)
#             ttk.Label(row, text=str(i+1), style="Muted.TLabel", width=3).pack(side="left")
#             lbl_v = ttk.Label(row, text=f"3.10 V", style="Text.TLabel")
#             lbl_v.pack(side="left")
#             self.cell_labels.append(lbl_v)

#     def _build_chart(self, parent):
#         self._title(parent, "Charging/Discharging")
#         canvas = tk.Canvas(parent, bg=COLOR_CARD, highlightthickness=0, height=220)
#         canvas.pack(fill="both", expand=True, padx=12, pady=12)
#         self.chart_canvas = canvas
#         self.chart_points = []
#         self._draw_chart_axes()

#     def _draw_chart_axes(self):
#         c = self.chart_canvas
#         c.delete("axes")
#         w = c.winfo_width() or 300
#         h = c.winfo_height() or 220
#         margin = 28
#         c.create_rectangle(margin, margin, w - margin, h - margin, outline="#1f2a33", tags="axes")
#         for i in range(9):
#             x = margin + i * (w - 2*margin) / 8
#             c.create_line(x, margin, x, h - margin, fill="#1f2a33", tags="axes")
#         for i in range(5):
#             y = margin + i * (h - 2*margin) / 4
#             c.create_line(margin, y, w - margin, y, fill="#1f2a33", tags="axes")

#     def _build_alerts(self, parent):
#         self._title(parent, "Alerts and Diagnostics")
#         body = ttk.Frame(parent, style="Card.TFrame")
#         body.pack(fill="both", expand=True, padx=16, pady=(0,16))
#         self.lbl_alert = ttk.Label(body, text="No alerts", style="Accent.TLabel")
#         self.lbl_alert.pack(anchor="w", pady=8)
#         self.btn_diag = ttk.Button(body, text="VIEW DIAGNOSTICS", command=self._show_diagnostics)
#         self.btn_diag.pack(anchor="w", pady=8)

#     def _build_power(self, parent):
#         self._title(parent, "Power Flow")
#         ttk.Label(parent, text="Energy consum", style="Muted.TLabel").pack(anchor="w", padx=16, pady=(0,12))
#         ttk.Label(parent, text="Efficiency", style="Muted.TLabel").pack(anchor="e", padx=16, pady=(0,12))

#     def _build_usage(self, parent):
#         self._title(parent, "Energy Usage")
#         ttk.Label(parent, text="Efficiency 91%", style="Muted.TLabel").pack(anchor="w", padx=16, pady=(0,12))

#     def _build_controls(self, parent):
#         left = ttk.Frame(parent, style="Card.TFrame")
#         left.pack(side="left", padx=12, pady=12)
#         ttk.Button(left, text="Start", command=self.start_updates).pack(side="left", padx=6)
#         ttk.Button(left, text="Stop", command=self.stop_updates).pack(side="left", padx=6)

#     def _show_diagnostics(self):
#         win = tk.Toplevel(self)
#         win.title("Diagnostics")
#         win.configure(bg=COLOR_BG)
#         ttk.Label(win, text="All systems nominal.", style="Text.TLabel").pack(padx=16, pady=16)

#     def start_updates(self):
#         self._running = True
#         self._tick()

#     def stop_updates(self):
#         self._running = False

#     def _tick(self):
#         if not getattr(self, "_running", False):
#             return
#         # Simulate values
#         soc = random.randint(50, 95)
#         voltage = 12 + random.random()*1.0
#         temp = 28 + random.random()*12
#         health = random.choice(["Good", "Good", "Good", "Fair"])  # mostly good

#         # Update labels
#         self.lbl_soc.config(text=f"{soc}%")
#         self.lbl_voltage.config(text=f"{voltage:.1f} V")
#         self.lbl_temp.config(text=f"{temp:.0f} °C")
#         self.lbl_health.config(text=health, style=("Good.TLabel" if health=="Good" else "Warn.TLabel"))

#         # Update cells
#         for i, lbl in enumerate(self.cell_labels):
#             cell_v = 3.05 + random.random()*0.12
#             lbl.config(text=f"{cell_v:.2f} V")

#         # Update alerts randomly
#         self.lbl_alert.config(text="No alerts" if random.random()>0.1 else "Check cell 3 voltage", style=("Accent.TLabel" if random.random()>0.1 else "Warn.TLabel"))

#         # Update chart points
#         self._update_chart_series()

#         self.after(REFRESH_MS, self._tick)

#     def _update_chart_series(self):
#         c = self.chart_canvas
#         w = c.winfo_width() or 300
#         h = c.winfo_height() or 220
#         margin = 28
#         # keep last 40 points
#         if len(self.chart_points) > 40:
#             self.chart_points.pop(0)
#         self.chart_points.append(random.uniform(-1.0, 8.0))
#         c.delete("series")
#         # map points
#         if len(self.chart_points) < 2:
#             return
#         min_y, max_y = -10, 10
#         span_x = (w - 2*margin)
#         span_y = (h - 2*margin)
#         for i in range(1, len(self.chart_points)):
#             x1 = margin + (i-1) / 39 * span_x
#             x2 = margin + i / 39 * span_x
#             def map_y(val):
#                 ratio = (val - min_y) / (max_y - min_y)
#                 return h - margin - ratio * span_y
#             y1 = map_y(self.chart_points[i-1])
#             y2 = map_y(self.chart_points[i])
#             c.create_line(x1, y1, x2, y2, fill=COLOR_ACCENT, width=2, tags="series")

# if __name__ == "__main__":
#     app = BMSApp()
#     app.after(300, app.start_updates)
#     app.mainloop()
